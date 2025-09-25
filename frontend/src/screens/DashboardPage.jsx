import React, { useEffect, useState, useCallback } from 'react';
import { PlusCircleIcon, PencilIcon, TrashIcon, UserCircleIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newRecipe, setNewRecipe] = useState({ title: '', description: '', cookTime: 30, ingredients: '', instructions: '' });

  const loadRecipes = useCallback(async () => {
    setLoading(true);
    try {
      const response = await manifest.from('recipes').find({
        include: ['owner'],
        sort: { createdAt: 'desc' },
        filter: { owner: { id: user.id } }
      });
      setRecipes(response.data);
    } catch (error) {
      console.error('Failed to load recipes:', error);
    } finally {
      setLoading(false);
    }
  }, [manifest, user.id]);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  const handleCreateRecipe = async (e) => {
    e.preventDefault();
    try {
      const ingredientsArray = newRecipe.ingredients.split(',').map(item => item.trim());
      await manifest.from('recipes').create({ ...newRecipe, ingredients: ingredientsArray, status: 'published' });
      setNewRecipe({ title: '', description: '', cookTime: 30, ingredients: '', instructions: '' });
      setIsModalOpen(false);
      loadRecipes();
    } catch (error) {
      console.error('Failed to create recipe:', error);
      alert('Failed to create recipe. Please check the fields and try again.');
    }
  };

  const handleDeleteRecipe = async (recipeId) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
        try {
            await manifest.from('recipes').delete(recipeId);
            loadRecipes();
        } catch (error) {
            console.error('Failed to delete recipe:', error);
            alert('Failed to delete recipe.');
        }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
                <UserCircleIcon className="h-8 w-8 text-gray-500"/>
                <div className="ml-3">
                    <p className="text-lg font-semibold text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                </div>
            </div>
            <div className="flex items-center space-x-4">
              <a href="/admin" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-600 hover:text-blue-600">Admin Panel</a>
              <button onClick={onLogout} className="inline-flex items-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50">
                <ArrowRightOnRectangleIcon className="-ml-0.5 mr-1.5 h-5 w-5 text-gray-500"/>
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="sm:flex sm:items-center sm:justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Your Recipes</h1>
                    <p className="mt-2 text-sm text-gray-600">Manage your collection of culinary creations.</p>
                </div>
                <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                    <button onClick={() => setIsModalOpen(true)} type="button" className="inline-flex items-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                        <PlusCircleIcon className="-ml-0.5 mr-1.5 h-5 w-5"/>
                        New Recipe
                    </button>
                </div>
            </div>

            {loading ? (
                <p className="text-center text-gray-500">Loading your recipes...</p>
            ) : recipes.length === 0 ? (
                <div className="text-center bg-white p-12 rounded-lg border-2 border-dashed border-gray-200">
                    <h3 className="text-xl font-medium text-gray-900">No recipes found</h3>
                    <p className="mt-1 text-sm text-gray-500">Get started by creating your first recipe.</p>
                    <div className="mt-6">
                        <button onClick={() => setIsModalOpen(true)} type="button" className="inline-flex items-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500">
                            <PlusCircleIcon className="-ml-0.5 mr-1.5 h-5 w-5"/>
                            Create Recipe
                        </button>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {recipes.map((recipe) => (
                        <div key={recipe.id} className="overflow-hidden rounded-lg bg-white shadow-md hover:shadow-xl transition-shadow duration-300 group">
                            <div className="aspect-w-4 aspect-h-3">
                                <img className="h-full w-full object-cover" src={recipe.image?.card?.url || 'https://placehold.co/400x300/e2e8f0/64748b?text=No+Image'} alt={recipe.title} />
                            </div>
                            <div className="p-4">
                                <h3 className="text-lg font-semibold text-gray-900 truncate">{recipe.title}</h3>
                                <p className="mt-1 text-sm text-gray-600 truncate">{recipe.description || 'No description provided.'}</p>
                                <p className="mt-2 text-xs text-gray-500">{recipe.cookTime} minutes</p>
                                <div className="mt-4 flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-1.5 rounded-full bg-gray-100 hover:bg-gray-200">
                                        <PencilIcon className="h-4 w-4 text-gray-600"/>
                                    </button>
                                    <button onClick={() => handleDeleteRecipe(recipe.id)} className="p-1.5 rounded-full bg-red-100 hover:bg-red-200">
                                        <TrashIcon className="h-4 w-4 text-red-600"/>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
      </main>

      {isModalOpen && (
        <div className="relative z-10" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>
          <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
              <div className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
                <form onSubmit={handleCreateRecipe}>
                  <div className="bg-white px-4 pb-4 pt-5 sm:p-6 sm:pb-4">
                    <h3 className="text-lg font-semibold leading-6 text-gray-900" id="modal-title">Create a New Recipe</h3>
                    <div className="mt-4 space-y-4">
                      <input type="text" placeholder="Recipe Title" value={newRecipe.title} onChange={(e) => setNewRecipe({...newRecipe, title: e.target.value})} className="w-full p-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" required />
                      <textarea placeholder="Description" value={newRecipe.description} onChange={(e) => setNewRecipe({...newRecipe, description: e.target.value})} className="w-full p-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" rows="3"></textarea>
                      <input type="number" placeholder="Cook Time (minutes)" value={newRecipe.cookTime} onChange={(e) => setNewRecipe({...newRecipe, cookTime: parseInt(e.target.value) || 0})} className="w-full p-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" required />
                      <input type="text" placeholder="Ingredients (comma-separated)" value={newRecipe.ingredients} onChange={(e) => setNewRecipe({...newRecipe, ingredients: e.target.value})} className="w-full p-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" />
                      <textarea placeholder="Instructions" value={newRecipe.instructions} onChange={(e) => setNewRecipe({...newRecipe, instructions: e.target.value})} className="w-full p-2 border rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" rows="5"></textarea>
                    </div>
                  </div>
                  <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                    <button type="submit" className="inline-flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 sm:ml-3 sm:w-auto">Create Recipe</button>
                    <button type="button" onClick={() => setIsModalOpen(false)} className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto">Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
